import * as bcrypt from 'bcrypt';
import config from '../config/configuration'; // update path

const {
  bcrypt: { saltRounds },
} = config();

export async function getPasswordHash(password: string) {
  return bcrypt.hash(password, saltRounds); // saltRounds is a number ✅
}
