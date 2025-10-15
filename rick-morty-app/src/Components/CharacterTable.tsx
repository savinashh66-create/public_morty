import { useReactTable, getCoreRowModel, flexRender, type ColumnDef } from '@tanstack/react-table';

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

interface Props {
  data: Character[];
  onRowClick: (id: number) => void;
}

const CharacterTable = ({ data, onRowClick }: Props) => {
  const columns: ColumnDef<Character>[] = [
    { accessorKey: 'image', header: 'Avatar', cell: (info) => <img src={info.getValue() as string} width={50} /> },
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'species', header: 'Species' },
    { accessorKey: 'gender', header: 'Gender' },
  ];

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <table border={1} cellPadding={8} style={{ width: '100%', marginTop: 10 }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} onClick={() => onRowClick(row.original.id)} style={{ cursor: 'pointer' }}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CharacterTable;