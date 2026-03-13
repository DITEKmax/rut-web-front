function greeting(gender, surname){
    let upperGender = gender.toUpperCase();
    let title = (upperGender === 'MAN') ? 'Mr' : 'Mrs';
    let formattedSurname = surname.charAt(0).toUpperCase() + surname.slice(1).toLowerCase();
    console.log(`Dear ${title}. ${formattedSurname}`);
}

greeting('MAN', 'sMiTh');
greeting('Woman', 'Smith');  
greeting('Man', 'Smith');   
greeting('woman', 'smith');   