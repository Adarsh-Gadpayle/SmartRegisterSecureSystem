
package in.adarsh.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import in.adarsh.entity.User;
import in.adarsh.service.myservice;

@RestController
@CrossOrigin("http://localhost:5173/")
public class mycontroller {
	
	@Autowired
	private myservice s;
	
	@PostMapping("/add")
	public User post(@RequestBody User user) {
		return s.add(user);
	}
	
	@DeleteMapping("/delete/{id}")
	public String delete(@PathVariable Long id) {
		s.delete(id);
		return "deleted";
	}
	
	@GetMapping("/home")
	public List<User> findall(){
		return s.alluser();
	}
	
	

}


