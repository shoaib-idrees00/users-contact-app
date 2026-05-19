import mongoose from "mongoose";

const contactSchema = mongoose.Schema({
  first_name: {
    type: String
  },
  last_name: {
    type: String
  },
  email: {
    type: String
  },
  phone: {
    type: String
  },
  address: {
    type: String
  }
});


//to set this schema which db(first name of the collection and then schema name which is applied on it)
const contact = mongoose.model('Contact', contactSchema);

export default contact