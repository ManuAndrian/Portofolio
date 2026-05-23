import React, { Component } from 'react'
import Navigation from '../components/Navigation'
import Logo from '../components/Logo'

export default class About extends Component {
  render() {
    return (
      <div>
        <Logo/>
        <Navigation/>
        <h1>A porpos</h1>
        <br />
        <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium explicabo commodi enim soluta saepe tempora temporibus perferendis possimus? In illum aperiam nihil nisi quo veniam ut facere eligendi vel cum.
        </p>
        <br />
        <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti dolore aspernatur quo obcaecati quos praesentium, officiis minima ipsum modi dolorem necessitatibus. Iusto ducimus doloremque suscipit placeat blanditiis! Tenetur, porro eveniet.
        </p>
      </div>
    )
  }
}
