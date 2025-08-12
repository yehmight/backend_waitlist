import bcrypt from 'bcryptjs';

const password = 'Iyanumasele1$'; // Replace with your real admin password
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err);
  } else {
    console.log('Hashed password:', hash);
  }
});
