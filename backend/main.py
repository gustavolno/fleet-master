from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
import models
from database import engine, get_db
from pydantic import BaseModel
from typing import List

# Cria as tabelas no Supabase ao iniciar
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Validações (Pydantic) ---
class VeiculoBase(BaseModel):
    marca: str
    modelo: str
    placa: str
    ano: int
    status: str = "DISPONIVEL"

class VeiculoCreate(VeiculoBase):
    pass

class VeiculoResponse(VeiculoBase):
    id: int
    class Config:
        from_attributes = True

# --- Rotas ---
@app.post("/veiculos/", response_model=VeiculoResponse)
def criar_veiculo(veiculo: VeiculoCreate, db: Session = Depends(get_db)):
    db_veiculo = db.query(models.Veiculo).filter(models.Veiculo.placa == veiculo.placa).first()
    if db_veiculo:
        raise HTTPException(status_code=400, detail="Placa já cadastrada")
    
    novo_veiculo = models.Veiculo(**veiculo.dict())
    db.add(novo_veiculo)
    db.commit()
    db.refresh(novo_veiculo)
    return novo_veiculo

@app.get("/veiculos/", response_model=List[VeiculoResponse])
def listar_veiculos(db: Session = Depends(get_db)):
    return db.query(models.Veiculo).all()

@app.get("/")
def read_root():
    return {"status": "FleetMaster Online 🚛", "banco": "PostgreSQL Conectado"}