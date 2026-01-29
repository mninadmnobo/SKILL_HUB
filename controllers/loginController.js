const users = require("../Database/userLoginInformation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function getUserInformationByUsernameAndPassword(username, password) {
  const userInformation = await users.getUserInformation();
  const filteredUser = userInformation.filter(
    (user) => String(user.USER_ID) === String(username)
  );
  return filteredUser;
}

const handleLogin = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res
      .status(400)
      .json({ message: "Username and password are required." });
  const foundUser = await getUserInformationByUsernameAndPassword(
    username,
    password
  );
  console.log(foundUser);
  if (!foundUser) return res.sendStatus(401); // Unauthorized
  //we need to  evaluate password now
  const match = await bcrypt.compare(String(password), foundUser[0].PASSWORD);

  if (match) {
    // create JWTs for authentication
    // creating token

    const token = jwt.sign(
      {
        userID: username,
        role: foundUser[0].ROLE,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.cookie("accesstoken", token, { maxAge: 3600000, httpOnly: true });
    if(foundUser[0].ROLE=='student')
    {
      res.redirect('/student');
    }

  } else {
    res.sendStatus(403); // Forbidden
  }
};

module.exports = { handleLogin };
