from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Veiculo(Base):
    __tablename__ = "veiculos"

    id = Column(Integer, primary_key=True, index=True)
    marca = Column(String)
    modelo = Column(String)
    placa = Column(String, unique=True, index=True)
    ano = Column(Integer)
    status = Column(String, default="DISPONIVEL") 
    
    manutencoes = relationship("Manutencao", back_populates="veiculo", cascade="all, delete")

class Manutencao(Base):
    __tablename__ = "manutencoes"

    id = Column(Integer, primary_key=True, index=True)
    descricao = Column(String)
    custo = Column(Float)
    data = Column(DateTime, default=datetime.utcnow)
    veiculo_id = Column(Integer, ForeignKey("veiculos.id"))
    
    veiculo = relationship("Veiculo", back_populates="manutencoes")