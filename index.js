const express = require('express');
const path = require('path');
const multer = require('multer');
// const upload = multer({ dest: 'uploads/' });
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, './uploads');
  },
  filename: function (req, file, cb) {
   return cb(null, `${Date.now()} - ${file.originalname}` )
  },
})
const upload = multer({ storage })
const app = express();
const PORT = 1000;

app.set("view engine" , 'ejs');
app.set("views" , path.resolve('./views'));

app.use(express.urlencoded({extended:false}));

app.get('/' , (req, res)=>{
    return res.render('homepage');
})

app.post('/upload', upload.single('Uploadfiles') ,(req,res)=> {
  console.log(req.body);
  console.log(req.file);

  return res.redirect('/');
})
app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`);
})
