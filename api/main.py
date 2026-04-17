from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import RegulaFalsiRequest, RegulaFalsiResponse
from solver import run_regula_falsi

app = FastAPI(
    title="Regula Falsi API",
    description="API to calculate roots using the False Position method and track iterations."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"], 
    allow_credentials=True,
    allow_methods=["*"], 
    allow_headers=["*"], 
)

@app.post("/api/solve", response_model=RegulaFalsiResponse)
def solve_root(request: RegulaFalsiRequest):
    try:
        # We only pass coefficients, tol, and max_iter now
        success, message, root, iterations = run_regula_falsi(
            coefficients=request.coefficients,
            tol=request.tol,
            max_iter=request.max_iter
        )
        
        return RegulaFalsiResponse(
            success=success,
            message=message,
            final_root=root,
            iterations=iterations
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))