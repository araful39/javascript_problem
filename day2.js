function vowelsAndConsonants(s) {

    let vowel='aeiou';

    for(let i=0; i<s.length; i++){
        if(vowel.includes(s[i]))
          console.log(`${s[i]}`);
    }

    for(let i=0; i<s.length; i++){
        if(!vowel.includes(s[i]))
          console.log(`${s[i]}`);
    }

   
   
}


vowelsAndConsonants("javascriptloops");