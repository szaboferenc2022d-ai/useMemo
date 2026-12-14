import { useMemo, useState } from "react";
import { Button, Card } from "react-bootstrap";

function calculateFactorial(number) {
    let result = 1;

    for (let i = 2; i <= number; i += 1) {
        result *= i;
    }

    return result;
}

function UseMemoExample() {
    const [number, setNumber] = useState(5);
    const [renderCount, setRenderCount] = useState(0);
    const factorial = useMemo(() => calculateFactorial(number), [number]);

    return (
        <main className="container py-4">
            <Card>
                <Card.Body>
                    <Card.Title>useMemo példa</Card.Title>
                    <p>A(z) {number}! értéke: <strong>{factorial}</strong></p>
                    <div className="d-flex justify-content-center gap-2">
                        <Button onClick={() => setNumber((value) => value + 1)}>Növelés</Button>
                        <Button
                            variant="secondary"
                            onClick={() => setRenderCount((value) => value + 1)}
                        >
                            Újrarajzolás
                        </Button>
                    </div>
                    <p className="mt-3">Újrarajzolások: {renderCount}</p>
                </Card.Body>
            </Card>
        </main>
    );
}

export default UseMemoExample;
