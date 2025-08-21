import React from "react"
import 'bootstrap/dist/css/bootstrap.min.css'
import { Button } from "react-bootstrap"
class ReactBtspApp extends React.Component {
    render() {
        return (
            <React.Fragment>
                <h2>We are using React-bootstrap library here.</h2>
                <h3>We will mostly use this library to apply css in React project instead of plain bootstrap.</h3>
                <Button variant="success">This is a success button.</Button>
            </React.Fragment>
        )
    }
}
export default ReactBtspApp