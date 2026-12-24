import R from './ed.mjs';
R('render_gpu.sh',[["w=1920 fps=30","w=${W:-1920} fps=30"],["-b:v 24M -maxrate 40M","-b:v ${BR:-24M} -maxrate ${MR:-40M}"],["export CREDIT=1 ","export W=${W:-1920} CREDIT=1 "],["# D=folder","# W=1280 BR=6M MR=9M for 720p at 6 Mbps. D=folder"]]);
