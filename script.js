// const hasMeeting = false;
// const meeting = new Promise((resolve,reject)=>{
//     if(!hasMeeting){
//         const meetingDetails = {
//             name : "Gang Brothers",
//             location : "undefind",
//             time : "1:00 am"
//         };
//         resolve(meetingDetails);
//     }
//     else{
//         reject(new Error("meeting canceled..."));
//     }
// })
// meeting.then((res)=>console.log(res))
// .catch((rej)=>console.log(rej));

// -------------------------------------

// const hasMeeting = false;
// const meeting = new Promise((resolve,reject)=>{
//     if (!hasMeeting) {
//         const meetingDetails = {
//             name:"Gang Brothers",
//             location:"undefined",
//             time :"1:00 am"
//         };
//         resolve(meetingDetails);
//     }
//     else{
//         reject(new Error("meeting canceled ... !!!"));
//     }
// })

// const addToCalender = (meetingDetails)=>{
//     const calender = `${meetingDetails.name} meeting is scheduled at ${meetingDetails.time} on ${meetingDetails.location}`
//     return Promise.resolve(calender);
// }
// meeting.then(addToCalender)
// .then((res)=>console.log(res))
// .catch((rej)=>console.log(rej));

// ---------------------------------------

// const promise1 = Promise.resolve("promise1 is completed!");
// const promise2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise2 is completed!")
//     },2000)
// })
// // promise1.then((res)=>console.log(res));
// // promise2.then((res)=>console.log(res));
// Promise.all([promise1,promise2]).then(res=>console.log(res))


// ---------------------------------------

function getMessage(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Hello callBack");
        },2000)
    })
}
function logMessage(message){
    console.log(message)
}
getMessage().then(logMessage);