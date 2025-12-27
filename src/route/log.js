const pool=require('../db/pool');
const {logger}=require('../middleware/logger');

module.exports=async(req,res)=>{
    const {event_id,event_type,entity_id,entity_type,service_name,payload}=req.body
    if(!event_id||!event_type||!payload||!service_name){
        logger.warn({traceId:req.traceId},'log:missing required fileds')
        return res.status(400).json({error:'event_id, service_name, event_type, payload required'})
    }

    try{
        const exisiting=await pool.query(
            'SELECT 1 FROM events WHERE event_id=$1',[event_id]
        )
        if(exisiting.rows.length>0){
            logger.info({traceId:req.traceId,event_id},'log:deduplicated')
            return res.status(200).json({status:'deduplicated'})
        }

        await pool.query(
            `INSERT INTO events(event_id,event_type,service_name,entity_id,entity_type,payload) VALUES ($1, $2, $3, $4, $5, $6)`,[event_id,event_type||null,service_name,entity_id||null,entity_type,payload]
        );
        await pool.query(
            'UPDATE events SET status=$1 WHERE event_id=$2',['succeeded',event_id]
        )

        logger.info({
            traceId:req.traceId,
            event_id,
            service_name,event_type
        },'log:ingested')
        return res.status(201).json({status:'ingested'})
    }catch(err){
        if(err.code==='23505'){
            await pool.query(
                'UPDATE events SET status=$1 WHERE event_id=$2',['duplicated',event_id]
            )
            return res.status(409).json({error:'event_id already exists'})
        }
        await pool.query(
            'UPDATE events SET status =$1 WHERE event_id=$2',['failed',event_id]
        )
        logger.error({err,traceId:req.traceId},'log:failed');
        return res.status(500).json({ error: 'log failed' });
    }

}