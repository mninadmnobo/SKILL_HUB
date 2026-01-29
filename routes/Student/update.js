const express = require('express');
const { type } = require('os');
const { runInNewContext } = require('vm');
const router = express.Router({mergeParams : true});
//homepage
router.post('/', (req, res) => 
{
      //  res.render('updateInfo');
        
});
module.exports=router;