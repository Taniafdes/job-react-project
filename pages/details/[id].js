import React from 'react'
import DetailComponent from '../../components/detail/DetailComponent'
import { useRouter } from 'next/router'

function index() {
  const router = useRouter();
  const {id} = router.query;
  return (
    <DetailComponent id={id}/>
  )
}

export default index