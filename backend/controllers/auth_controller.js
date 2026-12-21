import * as userService from '../services/users/userService.js'

export const showReqister = (req, res) => {
     console.log("aaa");
    }

export const postReqister = async (req, res, next) => {
    try {
        const result = await userService.registerUser({
            nama_user : req.body.nama_user,
            password : req.body.password
        })

        return res.status(201).json({
            status: 'success',
            code: 201,
            data: result
        });

    } catch (error) {
        next(error);
    }

    }

export const postLogin = async (req, res, next) => {
        try {
            const result = await userService.postLogin({
                nama_user : req.body.nama_user,
                password : req.body.password
            })

            return res.status(200).json({
                                    status: 'success',
                                    code: 200,
                                    data:result
            });

        } catch (error) {
            next(error)
        } 
    }

