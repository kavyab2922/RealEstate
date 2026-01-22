import { pgData } from "../data/pgData";
import PropertyCard from "../components/property/PropertyCard";

export default function PG() {
  return <div className="grid">{pgData.map(p=><PropertyCard key={p.id} property={p} />)}</div>;
}