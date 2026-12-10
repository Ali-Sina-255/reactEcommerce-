import * as yup from "yup";
export const validateSchema = yup
  .object({
    name: yup.string().required(),
    email: yup.string().required(),
    password: yup.string().min(6).required(),
  })
  .required();

export const SingInValidateSchema = yup.object({
  email: yup.string().required(),
  password: yup.string().min(6).required(),
});
