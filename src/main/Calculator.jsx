import { Component } from 'react'
import './Calculator.css'
import Button from "../components/Button";
import Display from "../components/Display";

const initState = {
    displayValue: '0',
    clearDisplay: false,
    operation: null,
    inputtedValues: [0, 0],
    currentIndex: 0
}

export default class Calculator extends Component {

    state = { ...initState }

    // segunda maneira de passar a função desejada para o evento click (onClick)
    constructor(props) {
        super(props);
        this.clearMemory = this.clearMemory.bind(this);
        this.setOperation = this.setOperation.bind(this);
        this.addDigit = this.addDigit.bind(this);
    }

    clearMemory() {
        this.setState(initState);
    }

    setOperation(operation) {
        if (this.state.currentIndex === 0) {
            this.setState({
                operation,
                currentIndex: 1,
                clearDisplay: true,
            });
        } else {
            const equals = operation === '=';
            const currentOperation = this.state.operation;

            const values = [...this.state.inputtedValues];
            console.log('first values', values)
            try {
                values[0] = eval(`${values[0]} ${currentOperation} ${values[1]}`);
                console.log('values[0]', values[0])
            } catch (e) {
                values[0] = this.state.values[0];
            }
            values[1] = 0;

            this.setState({
                displayValue: values[0],
                operation: equals ? null : operation,
                currentIndex: equals ? 0 : 1,
                clearDisplay: !equals,
                values,
            })
        }
    }

    addDigit(n) {
        if (n === '.' && this.state.displayValue.includes('.')) {

        }

        const clearDisplay = this.state.displayValue === '0' || this.state.clearDisplay;
        const currentValue = clearDisplay ? '' : this.state.displayValue;
        const displayValue = currentValue + n;
        this.setState({ displayValue, clearDisplay: false });

        if (n !== '.') {
            const i = this.state.currentIndex;
            const newValue = parseInt(displayValue);
            const values = [...this.state.inputtedValues];
            values[i] = newValue;
            this.setState({ inputtedValues: values });
            console.log(values);
        }
    }

    render() {
        // primeira maneira de passar a função desejada para o evento click (onClick)
        const addDigit = (n) => this.addDigit(n);
        const setOperation = (op) => this.setOperation(op);

        return (
            <div className="calculator">
                <Display value={this.state.displayValue}/>
                <Button label="AC" click={this.clearMemory} triple/>
                <Button label="/" click={this.setOperation} operation/>
                <Button label="7" click={this.addDigit}/>
                <Button label="8" click={this.addDigit}/>
                <Button label="9" click={this.addDigit}/>
                <Button label="*" click={this.setOperation} operation/>
                <Button label="4" click={this.addDigit}/>
                <Button label="5" click={this.addDigit}/>
                <Button label="6" click={this.addDigit}/>
                <Button label="-" click={this.setOperation} operation/>
                <Button label="1" click={this.addDigit}/>
                <Button label="2" click={this.addDigit}/>
                <Button label="3" click={this.addDigit}/>
                <Button label="+" click={setOperation} operation/>
                <Button label="0" click={addDigit} double/>
                <Button label="." click={this.addDigit}/>
                <Button label="=" click={this.setOperation}/>




            </div>
        )
    }
}
