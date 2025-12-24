const pool=require('./src/db/pool');
const {logger}=require('./src/middleware/logger');

const {event_id,event_type,service_name,entity_id,entity_event,payload}=req.body;
if(!event_id||!service_name||entity_id||!payload){
    logger.warn({traceId:req.traceId},'log:invalid required fields')
    return res.status(400).json({error:'are required'})
}

try{
    const exisiting=await pool.query(
        'SELECT 1 FROM events WHERE event_id=$1',[event_id]
    )
    if(exisiting.rows.length>0){
        logger.info({traceId:req.traceId,event_id},'log:deduplicate')
        return res.status(200).json({status:'deduplicate'})
    }

    await pool.query(
        `INSERT INTO events(event_id,event_type,service_name,entity_id,entity_type,payload)`,[event_id,event_type,service_name,entity_id,entity_event,payload]
    )
    logger.info({
        traceId:req.traceId,
        event_id,
        service_name,event_type
    },'log:ingested')
}