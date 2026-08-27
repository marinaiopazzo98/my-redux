type ContainerProps = {
    title: react.ReactNode;
  children: React.ReactNode;
};

export function Container({ title, children }: ContainerProps) {
    const [isExpandend, setIsExpanded] = React.useState(true);

    const handleToggleIsExpanded () {  
        setIsExpanded((t) => !t);
    }


  return (
    <div className="bg-slate-50 border p-4 flex-justify-between">
      <h2 className="text-lg font-bold">{title}
        <Button onClick={handleToggleIsExpanded}>Collapse</Button>
      </h2>
      {isExpanded && <div className="mt-4">{children}</div>}
    </div>
  );
}