type Person ={
    id: number
    name: string
}

type MyListItemProps = {
    person: Person
}

export function MyListItem({ person }: MyListItemProps){
    return (
        <li>{person.name}</li>
    )
}

export type MyListProps = {
    people : Person[]
}

export function MyList({ people }: MyListProps) {
    return (
        <ul>
            {people.map((person) = => (
               <MyListItem key={person.id} person={person} />
                ))}
        </ul>
    ) 
}