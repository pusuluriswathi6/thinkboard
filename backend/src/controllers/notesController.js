import Note from "../models/Note.js";


export  async function getAllnotes(_,res) {

   try{
    const notes = await Note.find().sort({createdAt: -1});
    res.status(200).json(notes)
   }
   catch(error){
    res.status(500).json({message: "Error retrieving notes", error: error.message})
}
}

export async function getNoteById(req,res) {
    try{
        const note = await Note.findById(req.params.id);
        if(!note){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(note);
    }
    catch(error){
        res.status(500).json({message: "Error retrieving note", error: error.message});
    }
}



export  async function createnotes(req,res) {
    try{
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json({message: "Note created successfully"});
    }
    catch(error){
        res.status(500).json({message: "Error creating note", error: error.message});
    }
}

export async function updatenotes(req,res)  {
    try{
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});
        if(!updatedNote){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note updated successfully", note: updatedNote});
    }
    catch(error){
        res.status(500).json({message: "Error updating note", error: error.message});
    }
}

export  async function deletenotes(req,res) {
    try{
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletedNote){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note deleted successfully", note: deletedNote});
    }
    catch(error){
        res.status(500).json({message: "Error deleting note", error: error.message});
    }
}

