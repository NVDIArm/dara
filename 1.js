function loadData(complete,error){
    console.log("Loding Data");
    const a = Math.random() >=0.5 ? complete : error;
    console.log(a);
}
let success = function(){
    console.log("success");
};
let failure = function(){
    console.log("Failed!");
}
loadData(success,failure);