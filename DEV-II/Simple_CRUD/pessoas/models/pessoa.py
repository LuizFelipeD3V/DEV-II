
from .base_model import BaseModel
from django.db import models
from django.core.validators import MinLengthValidator

class Pessoa(BaseModel):
    nome = models.CharField(max_length=100)
    cpf = models.CharField(max_length=11, unique=True,
                           validators=[MinLengthValidator(11)])
    data_nascimento = models.DateField()
    telefone = models.CharField(max_length=20)

    def __str__(self):
        return f"Nome: {self.nome} - CPF: {self.cpf}"