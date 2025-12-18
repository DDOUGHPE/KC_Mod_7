import { useState } from 'react';
import Table from 'react-bootstrap/Table';

function TableForm() {
  return(
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>User ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Dame</td>
          <td>Lillard</td>
          <td></td>
        </tr>
        <tr>
          <td>2</td>
          <td>Lillard</td>
          <td>Doncic</td>
          <td>@fat</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Larry</td>
          <td>Bird</td>
          <td>@twitter</td>
        </tr>
      </tbody>
    </Table>
  ) 
};

export default TableForm;