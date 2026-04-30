import React from 'react';

class PersonalPredictor extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            prediction: '',
        };
    }

    handlePredictionChange = (event) => {
        this.setState({ prediction: event.target.value });
    };

    makePrediction = () => {
        // Implement prediction logic here
        console.log(this.state.prediction);
    };

    render() {
        return (
            <div>
                <h1>Personal Predictor</h1>
                <input 
                    type="text" 
                    value={this.state.prediction} 
                    onChange={this.handlePredictionChange} 
                    placeholder="Enter your prediction" 
                />
                <button onClick={this.makePrediction}>Predict</button>
            </div>
        );
    }
}

export default PersonalPredictor;