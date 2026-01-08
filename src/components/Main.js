import React, {Component} from "react";

import Form from './Form';
import Tarefas from './Tarefas/index';
import './Main.css';

export default class Main extends Component{
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
  }

  state = {
    novaTarefa : '',
    tarefas:[],
    index: -1,
  }

componentDidMount(){
  const tarefas = JSON.parse(localStorage.getItem('tarefas'));

  if(!tarefas) return;

  this.setState({
    tarefas
  })
}

componentDidUpdate(prevProps, prevState){
  const { tarefas } = this.state;

  if (tarefas === prevState.tarefas) return;

  localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

handleSubmit = (e)=>{
  e.preventDefault();
  const {tarefas, index} = this.state;
  let {novaTarefa} = this.state;
  novaTarefa = novaTarefa.trim();

  if(tarefas.indexOf(novaTarefa)!== -1)return;

  if(novaTarefa ==='')return;

  const novasTarefas = [...tarefas]

  if (index === -1) {
    this.setState({
    tarefas: [...novasTarefas, novaTarefa],
    novaTarefa: ''
  }, () => this.inputRef.current.focus())
  } else {
    novasTarefas[index] = novaTarefa

  this.setState({
    tarefas: [...novasTarefas],
    index: -1,
    novaTarefa:''
  }, () => this.inputRef.current.focus())
  }
}

  handleChange = (e) =>{
    this.setState({
      novaTarefa: e.target.value
    })
  }

    handleEdit = (e, index) => {
    const {tarefas} = this.state

    this.setState({
    index,
    novaTarefa: tarefas[index],
  }, () => this.inputRef.current.focus())
  }

  handleDelete = (e, index) => {
    const {tarefas} = this.state
    const novasTarefas = [...tarefas]
    novasTarefas.splice(index, 1)

    this.setState({
    tarefas: [...novasTarefas]
    })
  }

  render(){
    const {novaTarefa, tarefas} = this.state
    return(
      <div className="main">
        <h1>Lista de Tarefa</h1>
      <Form
        handleSubmit={this.handleSubmit}
        handleChange={this.handleChange}
        novaTarefa={novaTarefa}
        inputRef={this.inputRef}
      />

      <Tarefas
        handleEdit={this.handleEdit}
        handleDelete={this.handleDelete}
        tarefas={tarefas}
      />

      </div>
    )
  }
}
