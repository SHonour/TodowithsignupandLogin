const date = new Date( Date.now() + (24 * 60 * 60 * 1000)); 

const options ={
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23' // Forces 24-hour format (00-23)
};
 const tomorrow = date


console.log(tomorrow.toLocaleString('en-GB', options))

export default tomorrow;
