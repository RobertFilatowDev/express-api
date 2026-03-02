const express = require('express')
const router = express.Router()


router.all('*', function(req, res, next) {
    if (req.isAuthenticated()) return next(); else res.redirect('/users/login')
})

// Require controller modules.


/// MONSTER ROUTES ///

router.get('/monsters', async function(req, res, next){
    const response = await fetch("http://localhost:3000/api/monsters");
    const json = await response.json();
    const monsterList = json.data;
    console.log(monsterList);
    
    res.render('monster_list',{
        monsterList: monsterList
    });
})

router.get('/monsters/create', function(req, res, next){
    res.render('monster_form')
})

router.post('/monsters/create', async function(req, res, next){
    try{ 
        console.log(req.body);
        const payload = JSON.stringify(req.body);
        const request = 
                    await fetch("http://localhost:3000/api/monsters", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json" // Setze den Content-Type-Header auf application/json
                    },
                    body: payload,
              });
    }catch{
        console.log(Error);
    }
   
})

// router.post('/monsters', async function(req, res, next){
//     const request = await fetch("http://localhost:3000/api/monsters", {
//         method: "POST",
//         body: '{"foo": "bar"}',
//       });
// })


module.exports = router