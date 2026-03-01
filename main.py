from fastapi import FastAPI,Depends,HTTPException
from schemas import Todo as TodoSchema ,TodoCreate,TodoUpdate
from sqlalchemy.orm import Session
from database import  engine,SessionLocal,Base
from models import Todo
from fastapi.middleware.cors import CORSMiddleware
Base.metadata.create_all(bind=engine)
app=FastAPI()
#add middle ware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],  
)
#depedency for Db Session
def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()
    
#Post Create Todo http://127.0.0.1:8000/todos or http://localhost:8000/todos
 
@app.post('/todos',response_model=TodoSchema)
def create(todo:TodoCreate ,db:Session=Depends(get_db)):
    db_todo=Todo(**todo.model_dump())
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo
#Get read all Todo http://127.0.0.1:8000/todos or http://localhost:8000/todos
@app.get('/todos',response_model=list[TodoSchema])
def read_todos(db:Session=Depends(get_db)):
    return db.query(Todo).all()
#Get read Todo http://127.0.0.1:8000/todos or http://localhost:8000/todos
@app.get('/todos/{todo_id}',response_model=TodoSchema)
def read_todo(todo_id:int,db:Session=Depends(get_db)):
    todo=db.query(Todo).filter(Todo.id== todo_id).first()
    if not todo:
        raise HTTPException(status_code=404,
                            detail="Todo not found")
    return todo
# delete delete Todo 
@app.delete('/todos/{todo_id}',response_model=TodoSchema)
def delete_todo(todo_id:int,db:Session=Depends(get_db)):
    todo=db.query(Todo).filter(Todo.id== todo_id).first()
    if not todo:
        raise HTTPException(status_code=404,
                            detail="Todo not found")
    db.delete(todo)
    db.commit()
    return todo
# put update todo
@app.put('/todos/{todo_id}',response_model=TodoSchema)
def update_todo(todo_id:int,updated:TodoUpdate,db:Session=Depends(get_db)):
    todo=db.query(Todo).filter(Todo.id==todo_id).first()
    if not todo:
        raise HTTPException(status_code=404,
                            detail="Todo not found")
    for key,value in updated.dict().items():
        setattr(todo,key,value)
    db.commit()
    db.refresh(todo)
    return todo
# patch toggle todo
@app.patch('/todos/{todo_id}',response_model=TodoSchema)
def update_toggle(todo_id:int,updated:TodoUpdate,db:Session=Depends(get_db)):
    todo=db.query(Todo).filter(Todo.id==todo_id).first()
    if not todo:
        raise HTTPException(status_code=404,
                            detail="Todo not found")
    for key,value in updated.dict(exclude_unset=True).items():
        setattr(todo,key,value)
    db.commit()
    db.refresh(todo)
    return todo