const express = require('express');
const { type } = require('os');
const { runInNewContext } = require('vm');
const router = express.Router({mergeParams : true});
//homepage
router.get('/', (req, res) => 
{
        const studentInfo = {
                studentID: req.user.STUDENT_ID,
                firstName: req.user.FIRST_NAME,
                lastName: req.user.LAST_NAME,
                phoneNo: req.user.PHONE_NO,
                phoneNo2: req.user.PHONE_NO2,
                email: req.user.EMAIL,
                bankNo: req.user.BANK_ACCOUNT,
                address: req.user.ADDRESS,
                dateOfBirth: req.user.DATE_OF_BIRTH,
                hall: req.user.HALL,
                nid: req.user.NID,
                deptID: req.user.DEPT_ID
              };

     //   console.log("this comes with each req " ,student);
        res.render('studentHomepage',{studentInfo});
        
});
router.use('/update-info',require('./Student/update-info'))
router.use('/update',require('./Student/update'))

module.exports=router;

