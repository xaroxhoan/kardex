import { validation } from '../contants';
import * as yup from 'yup';

yup.setLocale({
  mixed: {
    required: validation.Required,
  },
  string: {
    min: validation.min,
    max: validation.max,
    email: validation.Email,
  },
});
export default yup;
