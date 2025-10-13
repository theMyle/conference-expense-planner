type A = { name: string }
type B = { age: number }

type AB = A & B | B

let person: AB

