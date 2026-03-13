function progress(percent) {
  if (percent < 0 || percent > 100) {
    console.log('Error');
    return;
  }

  if (percent === 100) {
    console.log('100% Completed');
    return;
  }

  let rounded = Math.round(percent / 10) * 10;
  let filled = rounded / 10;
  let indicator = '[' + '#'.repeat(filled) + '-'.repeat(10 - filled) + ']';

  console.log(`${indicator} ${percent}%`);
}

progress(0);    
progress(30);   
progress(52);  
progress(59);  
progress(100);  
progress(-1);  