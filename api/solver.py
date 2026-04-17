from typing import Tuple, List, Optional

def evaluate_polynomial(coefficients: List[float], x: float) -> float:
    """Evaluates the polynomial at a given x."""
    return sum(c * (x ** i) for i, c in enumerate(reversed(coefficients)))

def auto_find_interval(coefficients: List[float], search_limit: int = 100, step: float = 1.0) -> Optional[Tuple[float, float]]:
    """
    Scans the x-axis from -search_limit to +search_limit looking for a sign change.
    """
    x = -float(search_limit)
    while x < search_limit:
        fa = evaluate_polynomial(coefficients, x)
        fb = evaluate_polynomial(coefficients, x + step)
        
        if fa * fb < 0:
            return (x, x + step)
            
        # Edge case: If we accidentally land exactly on a root during the scan
        if fa == 0:
            return (x, x) 
            
        x += step
        
    return None

def run_regula_falsi(
    coefficients: List[float], 
    tol: float, 
    max_iter: int
) -> Tuple[bool, str, Optional[float], List[dict]]:
    
    # 1. Automatically find the interval
    interval = auto_find_interval(coefficients)
    
    if not interval:
        return False, "Could not automatically find a root interval between -100 and 100.", None, []
        
    a, b = interval
    
    # 2. Proceed with Regula Falsi
    fa = evaluate_polynomial(coefficients, a)
    fb = evaluate_polynomial(coefficients, b)

    # Handle the exact root edge case from the scanner
    if a == b:
        return True, "Exact root found during interval scan.", round(a, 6), []

    iterations = []
    root = a

    for i in range(1, max_iter + 1):
        # Regula Falsi formula
        root = (a * fb - b * fa) / (fb - fa)
        fr = evaluate_polynomial(coefficients, root)

        iterations.append({
            "step": i,
            "a": round(a, 6),
            "b": round(b, 6),
            "root_approx": round(root, 6),
            "f_root": round(fr, 6),
            "error": abs(round(fr, 6))
        })

        if abs(fr) < tol:
            return True, f"Root found in interval [{a}, {b}].", round(root, 6), iterations

        if fa * fr < 0:
            b = root
            fb = fr
        else:
            a = root
            fa = fr

    return True, f"Max iterations reached in interval [{a}, {b}].", round(root, 6), iterations