/*import { useState, useRef } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function BillingTab() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", quantity: "" });
  const [taxRate] = useState(8.25);
  const [isPaid, setIsPaid] = useState(false);
  const [selectedPaymentMode, setSelectedPaymentMode] = useState(null);
  const [invoiceNo] = useState(Math.floor(Math.random() * 9000) + 1000);
  const [openDialog, setOpenDialog] = useState(false);
  const billRef = useRef(null);

  // --- Functions ---
  const addItem = () => {
    if (newItem.name && newItem.price && newItem.quantity) {
      setItems([...items, { ...newItem, id: Date.now() }]);
      setNewItem({ name: "", price: "", quantity: "" });
    }
  };

  const removeItem = (id) => setItems(items.filter((item) => item.id !== id));

  const subtotal = items.reduce((sum, i) => sum + Number(i.price) * Number(i.quantity), 0);
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  const handlePrint = async () => {
    if (!billRef.current) return;
    const canvas = await html2canvas(billRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("invoice.pdf");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffe5d9 0%, #ffd1b3 100%)",
        p: 4,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 3,
          maxWidth: 500,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          align="center"
          sx={{ color: "#ff6f61", fontWeight: 600 }}
        >
          Invoice #{invoiceNo}
        </Typography>

        <Box ref={billRef} display="flex" flexDirection="column" gap={2}>
          <Typography variant="subtitle1" align="center" sx={{ color: "#ff6f61", fontWeight: 500 }}>
            Status: {isPaid ? "Paid ✅" : "Unpaid ❌"}
          </Typography>

          <TextField
            label="Service / Medicine"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            type="number"
            label="Price"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            type="number"
            label="Quantity"
            value={newItem.quantity}
            onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <Button
            variant="contained"
            onClick={addItem}
            sx={{ backgroundColor: "#ff6f61", "&:hover": { backgroundColor: "#ff826e" } }}
          >
            Add Item
          </Button>
        </Box>
      </Paper>

      <TableContainer
        component={Paper}
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: "#fff0eb",
          borderRadius: 2,
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "#ffd1b3" }}>
            <TableRow>
              <TableCell><strong>Service / Medicine</strong></TableCell>
              <TableCell><strong>Price (₹)</strong></TableCell>
              <TableCell><strong>Quantity</strong></TableCell>
              <TableCell><strong>Subtotal (₹)</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.price.toFixed(2)}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{(item.price * item.quantity).toFixed(2)}</TableCell>
                <TableCell>
                  <IconButton sx={{ color: "#ff6f61" }} onClick={() => removeItem(item.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No items added yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      
      <Paper
        elevation={3}
        sx={{
          mt: 4,
          p: 3,
          maxWidth: 400,
          mx: "auto",
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          textAlign: "center",
        }}
      >
        <Typography>Subtotal: ₹{subtotal.toFixed(2)}</Typography>
        <Typography>Tax ({taxRate}%): ₹{tax.toFixed(2)}</Typography>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "#ff6f61" }}>
          Total: ₹{total.toFixed(2)}
        </Typography>

        <Box mt={2} display="flex" justifyContent="space-between" gap={1} flexWrap="wrap">
          <Button
            variant="contained"
            onClick={handlePrint}
            disabled={items.length === 0}
            sx={{
              backgroundColor: "#ff6f61",
              "&:hover": { backgroundColor: "#ff826e" },
              flex: 1,
            }}
          >
            Download PDF
          </Button>
          <Button
            variant={selectedPaymentMode === "card" ? "contained" : "outlined"}
            onClick={() => setSelectedPaymentMode("card")}
            sx={{ flex: 1 }}
          >
            Card
          </Button>
          <Button
            variant={selectedPaymentMode === "qr" ? "contained" : "outlined"}
            onClick={() => setSelectedPaymentMode("qr")}
            sx={{ flex: 1 }}
          >
            QR
          </Button>
          <Button
            variant="contained"
            onClick={() => setIsPaid(true)}
            sx={{ flex: 1, backgroundColor: "#4caf50", "&:hover": { backgroundColor: "#66bb6a" } }}
          >
            Mark Paid
          </Button>
        </Box>
      </Paper>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: "#ff6f61" }}>✅ Item Added</DialogTitle>
        <DialogContent>
          <Typography>The item has been successfully added.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: "#ff6f61" }}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}*/






import { useState, useRef } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const HospitalLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="70" height="70" fill="#E86C45">
    <circle cx="50" cy="50" r="48" stroke="#E86C45" strokeWidth="4" fill="white" />
    <rect x="40" y="20" width="20" height="60" rx="5" />
    <rect x="20" y="40" width="60" height="20" rx="5" />
  </svg>
);

export default function BillingTab() {
  const [patient, setPatient] = useState({ name: "", age: "", doctor: "", address: "" });
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", quantity: "" });
  const [taxRate] = useState(8.25);
  const [isPaid, setIsPaid] = useState(false);
  const [selectedPaymentMode, setSelectedPaymentMode] = useState(null);
  const [invoiceNo] = useState(Math.floor(Math.random() * 9000) + 1000);
  const [openDialog, setOpenDialog] = useState(false);

  const billRef = useRef(null);
  const hospitalName = "We Care Hospital";
  const hospitalAddress = "123 Main Street, City, State | +91 98765 43210";

  const addItem = () => {
    if (newItem.name && newItem.price && newItem.quantity) {
      setItems([...items, { ...newItem, id: Date.now() }]);
      setNewItem({ name: "", price: "", quantity: "" });
      setOpenDialog(true);
    }
  };

  const removeItem = (id) => setItems(items.filter((item) => item.id !== id));

  const subtotal = items.reduce((sum, i) => sum + Number(i.price) * Number(i.quantity), 0);
  const tax = (subtotal * taxRate) / 100;
  const total = subtotal + tax;

  const handlePayment = (mode) => {
    if (items.length === 0) return;

    if (mode === "gpay") {
      const upiUrl = `upi://pay?pa=8590381775@upi&pn=WeCareHospital&tn=InvoicePayment&am=${total.toFixed(
        2
      )}&cu=INR`;
      window.open(upiUrl, "_blank");
    }

    setSelectedPaymentMode(mode);
    setIsPaid(true);
  };

  const handlePrint = async () => {
    if (!billRef.current) return;
    const canvas = await html2canvas(billRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${invoiceNo}.pdf`);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #ffe5d9 0%, #ffd1b3 100%)", p: 4 }}>
     
      <Paper
        elevation={6}
        sx={{
          p: 3,
          maxWidth: 600,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Patient Name"
            value={patient.name}
            onChange={(e) => setPatient({ ...patient, name: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            label="Age"
            type="number"
            value={patient.age}
            onChange={(e) => setPatient({ ...patient, age: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            label="Consulted Doctor"
            value={patient.doctor}
            onChange={(e) => setPatient({ ...patient, doctor: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            label="Address"
            value={patient.address}
            onChange={(e) => setPatient({ ...patient, address: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
        </Box>
      </Paper>

     
      <Paper
        elevation={6}
        sx={{
          p: 3,
          maxWidth: 600,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Service / Medicine"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            type="number"
            label="Price"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: Number(e.target.value) })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            type="number"
            label="Quantity"
            value={newItem.quantity}
            onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <Button
            variant="contained"
            onClick={addItem}
            sx={{ backgroundColor: "#ff6f61", "&:hover": { backgroundColor: "#ff826e" } }}
          >
            Add Item
          </Button>
        </Box>
      </Paper>

     
      <TableContainer
        component={Paper}
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: "#fff0eb",
          borderRadius: 2,
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "#ffd1b3" }}>
            <TableRow>
              <TableCell><strong>Service / Medicine</strong></TableCell>
              <TableCell><strong>Price (₹)</strong></TableCell>
              <TableCell><strong>Quantity</strong></TableCell>
              <TableCell><strong>Subtotal (₹)</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.price.toFixed(2)}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{(item.price * item.quantity).toFixed(2)}</TableCell>
                <TableCell>
                  <IconButton sx={{ color: "#ff6f61" }} onClick={() => removeItem(item.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No items added yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

    
      <Paper
        elevation={3}
        sx={{
          mt: 4,
          p: 3,
          maxWidth: 400,
          mx: "auto",
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          textAlign: "center",
        }}
      >
        <Typography>Subtotal: ₹{subtotal.toFixed(2)}</Typography>
        <Typography>Tax ({taxRate}%): ₹{tax.toFixed(2)}</Typography>
        <Typography variant="h6" sx={{ fontWeight: 600, color: "#ff6f61" }}>
          Total: ₹{total.toFixed(2)}
        </Typography>

        <Box mt={2} display="flex" justifyContent="space-between" gap={1} flexWrap="wrap">
          <Button
            variant="contained"
            onClick={handlePrint}
            disabled={!isPaid || items.length === 0}
            sx={{ backgroundColor: "#ff6f61", "&:hover": { backgroundColor: "#ff826e" }, flex: 1 }}
          >
            Download bill
          </Button>
          <Button
            variant={selectedPaymentMode === "card" ? "contained" : "outlined"}
            onClick={() => handlePayment("card")}
            sx={{ flex: 1 }}
          >
            Card
          </Button>
          <Button
            variant={selectedPaymentMode === "gpay" ? "contained" : "outlined"}
            onClick={() => handlePayment("gpay")}
            sx={{ flex: 1 }}
          >
            GPay
          </Button>
          <Button
            variant={selectedPaymentMode === "cash" ? "contained" : "outlined"}
            onClick={() => handlePayment("cash")}
            sx={{ flex: 1 }}
          >
            Cash
          </Button>
        </Box>

        <Typography mt={2} sx={{ fontStyle: "italic", color: "#7a4f42" }}>
          ✨ Thank you for choosing {hospitalName}. Wishing you good health! ✨
        </Typography>
      </Paper>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: "#ff6f61" }}>✅ Item Added</DialogTitle>
        <DialogContent>
          <Typography>The item has been successfully added.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: "#ff6f61" }}>
            OK
          </Button>
        </DialogActions>
      </Dialog>

     
      <Box
        ref={billRef}
        sx={{
          position: "absolute",
          top: "-10000px",
          left: 0,
          width: 800,
          p: 2,
          backgroundColor: "#fff",
        }}
      >
        <Box textAlign="center" mb={2}>
          <HospitalLogo />
          <Typography variant="h5">{hospitalName}</Typography>
          <Typography variant="body2">{hospitalAddress}</Typography>
        </Box>

        
        <Box mb={2}>
          <Typography><strong>Patient Name:</strong> {patient.name}</Typography>
          <Typography><strong>Age:</strong> {patient.age}</Typography>
          <Typography><strong>Consulted Doctor:</strong> {patient.doctor}</Typography>
          <Typography><strong>Address:</strong> {patient.address}</Typography>
        </Box>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Service / Medicine</TableCell>
              <TableCell>Price (₹)</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Subtotal (₹)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.price.toFixed(2)}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{(item.price * item.quantity).toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        
        <Box mt={2} textAlign="right">
          <Typography>Subtotal: ₹{subtotal.toFixed(2)}</Typography>
          <Typography>Tax ({taxRate}%): ₹{tax.toFixed(2)}</Typography>
          <Typography variant="h6">Total: ₹{total.toFixed(2)}</Typography>
        </Box>

        <Typography textAlign="center" mt={2} fontStyle="italic">
          ✨ Thank you for choosing {hospitalName}. Wishing you good health! ✨
        </Typography>
      </Box>
    </Box>
  );
}





