from pydantic import BaseModel, Field
from typing import List, Optional

class RegulaFalsiRequest(BaseModel):
    coefficients: List[float] = Field(..., description="Polynomial coefficients [a_n, a_{n-1}, ..., a_0]")
    # Notice: a and b are completely removed
    tol: float = Field(1e-6, description="Tolerance for stopping criteria")
    max_iter: int = Field(100, description="Maximum number of iterations allowed")

class IterationStep(BaseModel):
    step: int
    a: float
    b: float
    root_approx: float
    f_root: float
    error: float

class RegulaFalsiResponse(BaseModel):
    success: bool
    message: str
    final_root: Optional[float]
    iterations: List[IterationStep]