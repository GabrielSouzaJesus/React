import Card from "../components/card";
import Container from "../components/container";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";

export default function PageComponents() {
  return (
    <Container>
      <div>
        <div>
          <h1 className="text-pink-dark">ToDo list</h1>
        </div>
        <div>
          <InputText />
        </div>
        <div>
          <InputCheckbox />
        </div>
        <div>
          <Card size="md">Olá Olá</Card>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className=" w-96 h-6" />
        </div>
      </div>
    </Container>
  );
}
