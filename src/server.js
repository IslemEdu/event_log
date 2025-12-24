const express=require('express')
const {requestLogger,logger}=require('./middleware/logger')

const health=require('./route/health')
const log=require('./route/log')
const metric = require('./route/metric')
const { cleanupOldEvents } = require('./job/cleanup')

const app=express()

app.use(requestLogger)
app.use(express.json())

app.post('/log',log);
app.get('/health',health)
app.get('/metric',metric)

cleanupOldEvents().catch(err=>
  logger.error({err},'startup cleanup:failed')
)
setInterval(async()=>{
  try{
    await cleanupOldEvents();
  }catch(err){
    logger.error({err},'scheduled cleanup:failed')
  }
},24*60*60*1000)

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  logger.info({ port: PORT }, 'server: started');
});