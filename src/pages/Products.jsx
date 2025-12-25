import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Typography,
} from "@mui/material";

const Products = () => {
  const products = [
    { id: 1, name: "Laptop Dell", price: 1500 },
    { id: 2, name: "MacBook Pro", price: 2200 },
    { id: 3, name: "iPhone 15", price: 1200 },
    { id: 4, name: "Samsung S24", price: 1100 },
    { id: 5, name: "Tai nghe Sony", price: 300 },
  ];

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Quản lý sản phẩm
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Tên sản phẩm</TableCell>
            <TableCell>Giá</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.id}</TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>${p.price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default Products;
