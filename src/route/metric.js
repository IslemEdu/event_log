const pool=require('../db/pool');
const {logger}=require('../middleware/logger');

module.exports=async(req,res)=>{
    try{
        const result=await pool.query(
            `SELECT COUNT(*) AS total FROM events WHERE created_at>NOW()-INTERVAL'5 minutes'`
        );
        const total=parseInt(result.rows[0].total);
        res.json({
            window_seconds:300,
            event:{
                total:total
            },
            timestamp:new Date().toISOString()
        })
    }catch(err){
        logger.error({err,traceId:req.traceId},'metric:failed');
        res.status(500).json({error:'metrics failed'})
    }
}