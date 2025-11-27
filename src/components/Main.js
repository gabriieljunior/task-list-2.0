import React, {Component} from "react";

import { FaPlus } from 'react-icons/fa';
import { FaEdit } from 'react-icons/fa';
import { FaWindowClose } from 'react-icons/fa';

import './Main.css';

export default class Main extends Component{
  state = {
    novaTarefa : '',
    tarefas:[
      'fazer cafe',
      'escovar dentes'
    ]
  }

  handleChange = (e) =>{
    this.setState({
      novaTarefa: e.target.value
    })
  }

  render(){
    const {novaTarefa, tarefas} = this.state
    return(
      <div className="main">
        <h1>Lista de Tarefa</h1>

      <form action="#" className="form">
        <input onChange={this.handleChange} type="text" value={novaTarefa} />
        <button  type="submit">
          <FaPlus />
        </button>
      </form>
      <ul className="tarefas">
        {tarefas.map((tarefa)=>(
          <li key={tarefa}>{tarefa}
            <span>
              <FaEdit className="edit"/>
              <FaWindowClose className="delete"/>
            </span>
          </li>
        ))}
      </ul>
      </div>
    )
  }
}
