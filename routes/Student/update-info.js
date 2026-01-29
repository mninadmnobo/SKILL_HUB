const express = require('express');
const { type } = require('os');
const { runInNewContext } = require('vm');
const router = express.Router({mergeParams : true});
//homepage
router.get('/', (req, res) => 
{
        res.render('updateInfo');
        
});
module.exports=router;