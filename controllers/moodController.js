const moods = require('../models/userModel');
exports.getAllMoods = (req, res) => {
    res.render('allMoods', { moods });
};
exports.filterMoods=(req,res)=>{
    const letter = req.params.letter.toLowerCase();
    const filtered =moods.filter((m)=>m.mood.toLowerCase().includes(letter));
    res.render('allMoods',{moods:filtered});
}