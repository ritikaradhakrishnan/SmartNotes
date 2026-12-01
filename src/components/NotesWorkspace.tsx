"use client";
import { useState } from "react";
import { Note } from "@prisma/client";
import { UserButton } from "@clerk/nextjs";
import AddEditNoteDialog from "./AddEditNoteDialog";
import AboutSmartNotes from "./AboutSmartNotes";
import AIChatBox from "./AIChatBox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function NotesWorkspace({notes}:{notes:Note[]}) {
 const [about,setAbout]=useState(false);
 const [showNotes,setShowNotes]=useState(false);
 const [query,setQuery]=useState("");
 const [open,setOpen]=useState(false);
 const [selected,setSelected]=useState<Note>();
 const visible=notes.filter(n=>(n.title+' '+(n.content??'')).toLowerCase().includes(query.toLowerCase()));
 function edit(note?:Note){setSelected(note);setShowNotes(false);setOpen(true)}
 function backup(){const url=URL.createObjectURL(new Blob([JSON.stringify({app:'SmartNotes',edition:'connected',notes},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='smartnotes-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <div className="flex h-[100dvh] flex-col bg-[#090909] text-white">
  <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-8">
   <button onClick={()=>setAbout(true)} aria-label="About SmartNotes" className="text-sm font-semibold">SmartNotes</button>
   <div className="flex items-center gap-5"><button onClick={()=>setShowNotes(true)} className="text-sm text-zinc-300 hover:text-white">Notes <span className="text-zinc-500">{notes.length}</span></button><UserButton afterSignOutUrl="/"/></div>
  </header>
  <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col"><AIChatBox open onClose={()=>{}} embedded/></main>
  <Dialog open={showNotes} onOpenChange={setShowNotes}><DialogContent className="max-h-[85vh] w-[calc(100%-32px)] overflow-y-auto rounded-lg text-foreground"><DialogHeader><DialogTitle>Notes</DialogTitle><DialogDescription>Saved notes the chat can reference.</DialogDescription></DialogHeader>
   <div className="flex gap-2"><Input aria-label="Search notes" placeholder="Search notes" value={query} onChange={e=>setQuery(e.target.value)}/><Button onClick={()=>edit()}>Add note</Button></div>
   <div className="divide-y divide-white/10">{visible.map(note=><button key={note.id} onClick={()=>edit(note)} className="block w-full py-4 text-left"><span className="text-sm font-medium">{note.title}</span><p className="mt-1 line-clamp-2 whitespace-pre-line break-words text-xs text-zinc-400">{note.content}</p></button>)}</div>
   {!visible.length&&<p className="py-5 text-sm text-zinc-400">{query?'No matching notes.':'Add a note to give the chat some context.'}</p>}
   <button onClick={backup} className="justify-self-start text-xs text-zinc-400 underline">Export notes</button>
  </DialogContent></Dialog>
  <AboutSmartNotes open={about} onOpenChange={setAbout}/><AddEditNoteDialog key={selected?.id??'new'} open={open} setOpen={setOpen} noteToEdit={selected}/>
 </div>;
}
