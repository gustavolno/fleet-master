from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# ---------------------------------------------------------
# 1. Cole o link do Supabase AQUI entre as aspas.
# 2. Substitua o texto "[YOUR-PASSWORD]" pela senha: bLcA!YtMucS46#F
# ---------------------------------------------------------
# Exemplo final deve ficar parecido com:
# "postgresql://postgres.abcdef:bLcA!YtMucS46#F@aws-0-sa-east-1.pooler.supabase.com:5432/postgres"

SQLALCHEMY_DATABASE_URL = "postgresql://postgres.yyadtmvzyxjenquroola:[YOUR-PASSWORD]@aws-1-us-east-1.pooler.supabase.com:6543/postgres"

# Substituindo a senha automaticamente se você colar com o placeholder
SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace("[YOUR-PASSWORD]", "bLcA!YtMucS46#F")

# O Supabase precisa que o ssl_mode seja 'require' para segurança
engine = create_engine(SQLALCHEMY_DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()