// let myName = "raghav    "
// let myName = "chai    "

// console.log(myName.trueLength);



let myheros = ["thor","spiderman"]

let heropower = {
    thor:"hammer",
    spiderman: "sling",

    getSpiderpower : function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

Object.prototype.raghav = function(){
    console.log(`Raghav is present in all objects`);
    
}

Array.prototype.heyraghav = function(){
    console.log(`Raghav say hello `);
    
}

// heropower.raghav()
// myheros.raghav()
// myheros.heyraghav()
// heropower.heyraghav()


// inheritance

const User={
    name: "raghav",
    email: "raghav@google.com"
}


const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TAsupport = {
    makeAssigment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

// Teacher.__proto__ = 

// modern syntax
Object.setPrototypeOf(TeachingSupport,Teacher)

let anotherUsername = "RaghavaurCode         "

String.prototype.trueLength = function(){

    console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length}`);
    
} // sum and java

anotherUsername.trueLength()
"raghav".trueLength()
"apple      ".trueLength()

