const pool=require('../db/pool');
const {logger}=require('../middleware/logger')

module.exports=async(req,res)=>{
    try{
        await pool.query('SELECT 1');
        res.json({
            ok:true,
            timestamp:new Date().toDateString(),
            db:'connected'
        })
    }catch(err){
        logger.error({traceId:req.traceId},'health:db check failed')
        res.status(503).json({
            ok:false,
            timestamp:new Date().toISOString(),
            db:'disconnected',
            error:err.message
        })
    }
}