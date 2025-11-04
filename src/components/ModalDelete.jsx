import axios from 'axios';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalDelete({ id, name }) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleDelete = (e) => {
        e.preventDefault();
        axios.delete(process.env.REACT_APP_API_BACKEND + "products/" + id)
            .then((res) => {
                alert("delete successful");
                setShow(false)
                window.location.reload()
            })
            .catch((err) => {
                alert("update failed");
                setShow(false)
            });
    }



    return (
        <>
            <button
                className="btn btn-danger"
                style={{ marginRight: "10px" }}
                onClick={handleShow}
            >
                Delete Product
            </button>

            <Modal show={show} onHide={handleClose} animation={false}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are sure want to delete product {name}?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="danger" onClick={handleDelete}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ModalDelete;