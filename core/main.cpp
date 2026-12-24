#include "render.h"
#include "sky.h"
#include "post.h"
#include "sim.h"
static volatile int g_job=0; EXPORT int*job_ptr(){return (int*)&g_job;}
EXPORT void build_mesh(int id,int tid,int persist){buildMesh(g_mesh[id],tid,persist);}
