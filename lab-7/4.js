const storage = []; 

function add(key, value) {

  if (!key || !value) {
    console.log('INVALID');
    return;
  }

  const isDuplicate = storage.some(
    ([k, v]) => k.toLowerCase() === key.toLowerCase() || v.toLowerCase() === value.toLowerCase()
  );

  if (isDuplicate) {
    console.log('DUPLICATE');
    return;
  }

  storage.push([key, value]);

  storage.forEach(([k, v]) => console.log(`${k}-${v}`));
}


add('ru', 'russia');
add('ru', 'россия');
add('rf', 'russia');
add('RU', 'Russia');
add('su', 'ussr');
add('', undefined);
add('russia', 'ru');

