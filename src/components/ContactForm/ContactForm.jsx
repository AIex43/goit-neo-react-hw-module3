import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const schema = Yup.object({
  name: Yup.string().min(3).max(50).required("Required"),
  number: Yup.string().min(3).max(50).required("Required"),
});

export default function ContactForm({ onAdd }) {
  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={schema}
      onSubmit={(values, actions) => {
        onAdd(values);
        actions.resetForm();
      }}
    >
      <Form>
        <div>
          <Field name="name" placeholder="Name" />
          <ErrorMessage name="name" component="div" />
        </div>

        <div>
          <Field name="number" placeholder="Number" />
          <ErrorMessage name="number" component="div" />
        </div>

        <button type="submit">Add contact</button>
      </Form>
    </Formik>
  );
}