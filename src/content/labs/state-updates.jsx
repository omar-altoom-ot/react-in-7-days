import { Component, useState } from 'react'

function FunctionCounter({ label }) {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(n => n + 1)}>{label}: {count}</button>
}
class ClassCounter extends Component {
  state = { count: 0 }
  increment = () => this.setState(state => ({ count: state.count + 1 }))
  render() {
    return <button onClick={this.increment}>{this.props.label}: {this.state.count}</button>
  }
}
export default function App({ labels = ['Function', 'Class'] }) {
  return <div><FunctionCounter label={labels[0]} /><ClassCounter label={labels[1]} /></div>
}
