const SUCCESS = 'success';
const FAIL = 'fail';
const ERROR = 'error';



const success = ({res , status=200 , data})=>{
  return res.status(status).json({message:SUCCESS , data})
}

const sendFail  = ({res , status=404 , info})=>{
  return res.status(status).json({message:FAIL , info})
}

const sendError  = ({res , status=500 , error})=>{
  return res.status(status).json({message:ERROR , error})
}

module.exports = {success , sendError , sendFail ,  SUCCESS , FAIL , ERROR}