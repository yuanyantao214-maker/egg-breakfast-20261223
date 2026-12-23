import { mkdirSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const LINE="Fry one egg in chili crisp, spoon the hot oil over the white until lacy, then eat it on toast so the yolk becomes the sauce.";
if(LINE.length>180) throw new Error("too long");
const dir=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output"; mkdirSync(dir,{recursive:true}); writeFileSync(join(dir,"entry.txt"),LINE+"\n","utf8"); console.log(LINE);
