const pool=require('../db/pool')
const {logger}=require('../middleware/logger')

async function cleanupOldEvents(){
    try{
        const result=await pool.query(
            `DELETE FROM events WHERE created_at<NOW()-interval'90 days'`
        )
        const deleteCount=result.rowCount;
        logger.info({deleteCount},'cleanup:old events removed')
    }catch(err){
        logger.error({ err }, 'cleanup: failed');
        throw err;
    }
}

module.exports = { cleanupOldEvents };